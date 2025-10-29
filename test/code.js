
import { readFile } from 'fs/promises';

function parseBigIntBase(valueString, base) {
  const baseBigInt = BigInt(base);
  let result = 0n;

  for (const char of valueString) {
    
    const digit = parseInt(char, 36);

    result = result * baseBigInt + BigInt(digit);
  }
  return result;
}


async function calculateConstant(filePath) {
  try {
    
    const jsonString = await readFile(filePath, 'utf8');
    const data = JSON.parse(jsonString);

    
    const k = data.keys.k;
    const m = k - 1;

    console.log(`k = ${k}, so the polynomial degree m = ${m}`);
    console.log(`We will use the first ${m} roots to find 'c'.`);

    
    let c_product = 1n;

    for (let i = 1; i <= m; i++) {
      const key = i.toString(); 
      const rootData = data[key];

      if (!rootData) {
        throw new Error(`Root data for key "${key}" is missing.`);
      }

      const base = parseInt(rootData.base, 10);
      const value = rootData.value;

      
      const root = parseBigIntBase(value, base);
      
      
      c_product = c_product * root;
    }

    if (m % 2 !== 0) {
      c_product = c_product * -1n; 
    }

    console.log('\n--------------------------------');
    console.log('Final Constant "c":');
    console.log(c_product.toString());
    console.log('--------------------------------');

  } catch (error) {
    console.error('An error occurred:', error);
  }
}


calculateConstant('./testcase.json');