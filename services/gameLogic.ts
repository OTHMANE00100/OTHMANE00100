import { Question } from '../types';

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const evaluateExpression = (expr: string): number => {
    try {
        // A safer way than direct eval, using Function constructor.
        // It's still powerful, but slightly more contained. For this app's context it's fine.
        const sanitizedExpr = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/–/g, '-');
        // eslint-disable-next-line no-new-func
        const result = new Function('return ' + sanitizedExpr)();
        return Math.round(result * 100) / 100; // Round to 2 decimal places
    } catch (e) {
        console.error("Could not evaluate expression:", expr, e);
        return 0; // fallback
    }
}

export const gameLogic = {
  getHintForLevel(level: number): string | null {
    const hints: { [key: number]: string } = {
        3: "Rappel : (+ × + = +), (– × + = –), (– × – = +)",
        6: "Rappel : 2² = 4, (–3)² = 9",
        9: "Trouvez la valeur de 'x'.",
    };
    return hints[level] || null;
  },

  generateQuestionForLevel(level: number): Question {
    let text = '';
    let answer = 0;

    switch (level) {
      case 1: { // Additions
        const a = rand(-10, 10);
        const b = rand(-10, 10);
        text = `${a} + ${b >= 0 ? b : `(${b})`} = ?`;
        answer = a + b;
        break;
      }
      case 2: { // Soustractions
        const a = rand(-10, 10);
        const b = rand(-10, 10);
        text = `${a} – ${b >= 0 ? b : `(${b})`} = ?`;
        answer = a - b;
        break;
      }
      case 3: { // Multiplications
        const a = rand(-5, 5);
        const b = rand(-5, 5);
        text = `${a} × ${b >= 0 ? b : `(${b})`} = ?`;
        answer = a * b;
        break;
      }
      case 4: { // 4 operations
        const ops = ['+', '–', '×'];
        const a = rand(1, 10);
        const b = rand(1, 10);
        let c = rand(2, 8);
        const op1 = ops[rand(0, 2)];
        const op2 = ops[rand(0, 2)];
        
        // Avoid division by zero issues
        if (op2 === '÷') {
             const tempResult = evaluateExpression(`${a} ${op1} ${b}`);
             if (tempResult % c !== 0) { // try to get integer results
                 c = [2, 3, 4, 5].find(d => tempResult % d === 0) || c;
             }
        }
        
        text = `${a} ${op1} ${b} ${op2} ${c} = ?`;
        answer = evaluateExpression(text.split(' = ?')[0]);
        break;
      }
      case 5: { // Parentheses
        const a = rand(1, 8);
        const b = rand(1, 8);
        const c = rand(1, 5);
        const ops = ['+', '–', '×'];
        const op = ops[rand(0, 2)];
        text = `(${a} ${op} ${b}) × ${c} = ?`;
        answer = evaluateExpression(`(${a} ${op} ${b}) * ${c}`);
        break;
      }
      case 6: { // Puissances
        const base = rand(-5, 5);
        const exp = 2; // Keep it simple with squares
        const add = rand(1, 20);
        const op = rand(0, 1) === 0 ? '+' : '-';
        text = `(${base})² ${op} ${add} = ?`;
        answer = Math.pow(base, exp) + (op === '+' ? add : -add);
        break;
      }
      case 7: { // Challenges (word problems)
        const challenges = [
          { text: "Le double de (–3) plus 5.", answer: (-3) * 2 + 5 },
          { text: "La somme de 4² et de –6.", answer: 16 - 6 },
          { text: "Le triple de (2 – 5) multiplié par (–2).", answer: (3 * (2 - 5)) * (-2) },
          { text: "La moitié de (8 + 4) moins 3.", answer: (8 + 4) / 2 - 3 },
          { text: "Le carré de (–4) divisé par 8.", answer: Math.pow(-4, 2) / 8 }
        ];
        const challenge = challenges[rand(0, challenges.length - 1)];
        return challenge;
      }
      case 8: { // Fractions
        const den1 = [2, 3, 4, 5, 6, 8][rand(0, 5)];
        const den2 = den1 * rand(1, 2); // make one denominator a multiple of the other for simplicity
        const num1 = rand(1, den1 - 1);
        const num2 = rand(1, den2 - 1);
        const op = rand(0, 1) === 0 ? '+' : '–';
    
        text = `${num1}/${den1} ${op} ${num2}/${den2} = ?`;
        
        const commonDenominator = den2;
        const newNum1 = num1 * (commonDenominator / den1);
        
        let resultNum;
        if (op === '+') {
          resultNum = newNum1 + num2;
        } else {
          resultNum = newNum1 - num2;
        }
        
        answer = resultNum / commonDenominator;
        break;
      }
      case 9: { // Simple Algebra
        const a = rand(2, 5); // coefficient of x
        let x = rand(-5, 5); // the answer
        if (x === 0) x = 1; // avoid x=0
        const b = rand(-10, 10);
        const c = a * x + b;
        
        const bSign = b >= 0 ? '+' : '–';
        const bAbs = Math.abs(b);
        
        text = `${a}x ${bSign} ${bAbs} = ${c}`;
        answer = x;
        break;
      }
      case 10: { // Méga Challenge
        let a = rand(-5, 5);
        if (a===0) a=1;
        const b = rand(2, 4);
        const c = rand(1, 5);
        const op1 = rand(0,1) === 0 ? '+' : '-';
        const op2 = rand(0,1) === 0 ? '×' : '÷';
    
        let expression = `(${a}² ${op1} ${b}) ${op2} ${c}`;
        let tempAnswer = Math.pow(a, 2) + (op1 === '+' ? b : -b);
    
        if (op2 === '÷' && tempAnswer % c !== 0) {
            expression = `(${a}² ${op1} ${b}) × ${c}`;
            answer = tempAnswer * c;
        } else {
            answer = op2 === '×' ? tempAnswer * c : tempAnswer / c;
        }
        
        text = `${expression} = ?`;
        break;
      }
      default:
        return { text: '1 + 1 = ?', answer: 2 };
    }

    return { text, answer };
  }
};
