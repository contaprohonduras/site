// Monetary operations use integer cents. Nonnegative amounts; explicit decimal separator.
export function cents(raw) {
 const s=String(raw).trim();
 if(!/^\d{1,9}(?:[.,]\d{1,2})?$/.test(s))throw new Error('Ingrese un importe de 0 a 999999999.99, sin separadores de miles y con máximo dos decimales.');
 const [whole,decimal='']=s.replace(',','.').split('.');
 return BigInt(whole)*100n+BigInt(decimal.padEnd(2,'0'));
}
const rounded=(n,d)=>(n+d/2n)/d;
export function isv(raw,rate,mode){
 if(!['15','18'].includes(String(rate)))throw new Error('Seleccione una tasa previamente determinada.');
 if(!['net','gross'].includes(mode))throw new Error('Seleccione el tipo de importe.');
 const a=cents(raw),r=BigInt(rate);
 if(mode==='net'){const tax=rounded(a*r,100n);return {base:a,tax,total:a+tax};}
 const base=rounded(a*100n,100n+r);return {base,tax:a-base,total:a};
}
export function profit(priceRaw,costRaw,fixedRaw,qtyRaw){
 const price=cents(priceRaw),cost=cents(costRaw),fixed=cents(fixedRaw),q=String(qtyRaw).trim();
 if(price<=0n)throw new Error('El precio debe ser mayor que cero.');
 if(!/^\d{1,7}$/.test(q))throw new Error('Ingrese unidades enteras de 0 a 9999999.');
 const qty=BigInt(q),contribution=price-cost;
 return {revenue:price*qty,variable:cost*qty,contribution,margin:Number(contribution)/Number(price)*100,operating:contribution*qty-fixed,breakEven:contribution>0n?(fixed+contribution-1n)/contribution:null};
}
export function money(v){
 const neg=v<0n;const a=neg?-v:v;
 return (neg?'-':'')+'L '+(a/100n).toLocaleString('en-US')+'.'+String(a%100n).padStart(2,'0');
}
