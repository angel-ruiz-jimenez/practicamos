/* Regalos QR · cifrado compartido
   Cada QR lleva el texto cifrado con AES-128-GCM y una clave aleatoria propia (DK).
   DK viaja "envuelta" una vez por contraseña (DK xor PBKDF2(contraseña, sal)), así que
   cualquiera de las contraseñas (1 o 2) abre todos los QR y el QR crece solo 16 bytes por contraseña.
   Formato: "r2." + base64url( nº de contraseñas(1) | sal(12) | envoltorios(16 × n) | texto cifrado + etiqueta ) */
const Regalos=(()=>{
const enc=new TextEncoder(),dec=new TextDecoder(),PREFIJO='r2.',ITER=150000,CERO=new Uint8Array(12);
const b64u=b=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const azar=n=>crypto.getRandomValues(new Uint8Array(n));
const xor=(a,b)=>a.map((v,i)=>v^b[i]);
async function bits(pw,sal){
  const base=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:sal,iterations:ITER,hash:'SHA-256'},base,128));
}
const aes=dk=>crypto.subtle.importKey('raw',dk,'AES-GCM',false,['encrypt','decrypt']);
/* texto + 1 o 2 contraseñas → "r2.…" (la IV fija es segura: cada QR usa su propia clave DK) */
async function cifrar(texto,pws){
  pws=[].concat(pws).filter(Boolean);
  if(pws.length<1||pws.length>2)throw new Error('Hacen falta una o dos contraseñas');
  const sal=azar(12),dk=azar(16);
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:CERO},await aes(dk),enc.encode(texto)));
  const env=[];for(const p of pws)env.push(xor(dk,await bits(p,sal)));
  const out=new Uint8Array(1+12+16*pws.length+ct.length);
  out[0]=pws.length;out.set(sal,1);env.forEach((e,i)=>out.set(e,13+16*i));out.set(ct,13+16*pws.length);
  return PREFIJO+b64u(out);
}
/* devuelve el texto, o lanza Error('formato' | 'clave') */
async function descifrar(carga,pw){
  if(!carga.startsWith(PREFIJO))throw new Error('formato');
  let b;try{b=unb64u(carga.slice(PREFIJO.length))}catch(e){throw new Error('formato')}
  const n=b[0];
  if(!(n>=1&&n<=2)||b.length<13+16*n+16)throw new Error('formato');
  const k=await bits(pw,b.slice(1,13)),cuerpo=b.slice(13+16*n);
  for(let i=0;i<n;i++){
    try{return dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:CERO},await aes(xor(b.slice(13+16*i,29+16*i),k)),cuerpo))}catch(e){}
  }
  throw new Error('clave');
}
const esCarga=data=>{try{const u=new URL(data);return u.hash.startsWith('#'+PREFIJO)?u.hash.slice(1):null}catch(e){return null}};
return{cifrar,descifrar,esCarga,PREFIJO};
})();
