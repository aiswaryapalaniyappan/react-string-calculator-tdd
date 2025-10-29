export function stringCalculator(numbers: string): number {
  if (!numbers.trim()) return 0; 

  let delimiters = [",", "\n"];

  if (numbers.startsWith("//")) {
    const delimiterLineEnd = numbers.indexOf("\n");
    const delimiterPart = numbers.substring(2, delimiterLineEnd);


    if (delimiterPart.startsWith("[") && delimiterPart.endsWith("]")) {
      const pattern = /\[(.*?)\]/g;
      let match;
      delimiters = [];

      while ((match = pattern.exec(delimiterPart)) !== null) {
        delimiters.push(match[1]);
      }
    } else {
      delimiters = [delimiterPart];
    }

    numbers = numbers.substring(delimiterLineEnd + 1); 
  }

  
  const replaceRegex = new RegExp(delimiters.map(d => escapeRegex(d)).join("|"), "g");


  if (numbers.match(replaceRegex) && numbers.endsWith(delimiters[0])) {
    throw new Error("Input cannot end with a delimiter.");
  }

  const numArray = numbers
    .replace(replaceRegex, ",")
    .split(",")
    .map(n => n.trim())
    .filter(n => n !== "")
    .map(n => {
      const value = Number(n);
      if (isNaN(value)) throw new Error("Invalid number found.");
      return value;
    });


  const negatives = numArray.filter(n => n < 0);
  if (negatives.length > 0) {
    throw new Error(`Negative numbers not allowed: ${negatives.join(", ")}`);
  }


  return numArray.reduce((sum, n) => sum + n, 0);
}


function escapeRegex(delimiter: string) {
  return delimiter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
