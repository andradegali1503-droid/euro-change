const{fromDollarToYen}=require('./app');

test('convert USD to JPY', () => {
  expect(fromDollarToYen(1)).toBeCloseTo(146.26);
});