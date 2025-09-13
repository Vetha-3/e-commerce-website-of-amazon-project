import{formatCurrency} from '../../scripts/utils/money.js';

describe('testSuite:formatCurrency',()=>{
  it('convert cents into dollers',()=>{
    expect(formatCurrency(2090)).toEqual('20.90');
  });

  it('work with zero',()=>{
    expect(formatCurrency(0)).toEqual('0.00');
  });

   it('round up the nearest cents',()=>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
});