import assert from 'node:assert/strict';
import {cents,isv,profit,money} from '../public/tools/calculations.mjs';
const cases=[
 ['ISV 15% neto',()=>assert.deepEqual(isv('1000','15','net'),{base:100000n,tax:15000n,total:115000n})],
 ['ISV 18% neto',()=>assert.deepEqual(isv('1000','18','net'),{base:100000n,tax:18000n,total:118000n})],
 ['ISV 15% incluido',()=>assert.deepEqual(isv('1150','15','gross'),{base:100000n,tax:15000n,total:115000n})],
 ['ISV 18% incluido',()=>assert.deepEqual(isv('1180','18','gross'),{base:100000n,tax:18000n,total:118000n})],
 ['Redondeo medio centavo',()=>assert.equal(isv('0.10','15','net').tax,2n)],
 ['Cero',()=>assert.equal(isv('0','15','gross').total,0n)],
 ['Decimal coma',()=>assert.equal(cents('123,45'),12345n)],
 ['Límite',()=>assert.equal(cents('999999999.99'),99999999999n)],
 ['Negativo',()=>assert.throws(()=>cents('-1'))],
 ['Exceso de precisión',()=>assert.throws(()=>cents('1.001'))],
 ['Separador miles',()=>assert.throws(()=>cents('1,000.00'))],
 ['Tasa no admitida',()=>assert.throws(()=>isv('100','0','net'))],
 ['Total conservado',()=>{const r=isv('0.01','18','gross');assert.equal(r.base+r.tax,r.total)}],
 ['Rentabilidad normal',()=>{const r=profit('250','150','10000','150');assert.equal(r.operating,500000n);assert.equal(r.breakEven,100n);assert.equal(r.margin,40)}],
 ['Punto equilibrio redondeado arriba',()=>assert.equal(profit('3','0','10','4').breakEven,4n)],
 ['Contribución negativa',()=>assert.equal(profit('100','120','1000','10').breakEven,null)],
 ['Contribución cero',()=>assert.equal(profit('100','100','0','0').breakEven,null)],
 ['Unidades cero',()=>assert.equal(profit('100','50','1000','0').operating,-100000n)],
 ['Precio cero',()=>assert.throws(()=>profit('0','0','0','1'))],
 ['Unidades fraccionarias',()=>assert.throws(()=>profit('1','0','0','1.5'))],
 ['Formato negativo',()=>assert.equal(money(-123456n),'-L 1,234.56')]
];let passed=0;for(const [name,run] of cases){run();passed++;console.log('PASS '+name)}console.log('TOOLS_TESTS='+passed+'/'+cases.length);
