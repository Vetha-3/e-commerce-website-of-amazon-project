import{formatCurrency} from '../../scripts/utils/money.js'


console.log("testSuite:formatCurrency");
console.log("convert cents into dollers")
if(formatCurrency(2050)=='20.50'){
  console.log('passed');
}else{
  console.log('failed');
}
console.log("work with zero");
if(formatCurrency(0)=='0.00'){
  console.log('passed');
}else{
  console.log('failed');
}
console.log("round up the nearest cents");
if(formatCurrency(2000.5)=='20.01'){
  console.log('passed');
}else{
  console.log('failed');
}
