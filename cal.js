let buttons=document.querySelectorAll(".one");
let display=document.querySelector(".display");
let calcu=false;
buttons.forEach((butt)=>{
    butt.addEventListener("click",()=>{
         const value = butt.innerText;
        if (value === "AC") {
            display.innerText = "";
            return;
        } else if (value === "Del") {
            display.innerText = display.innerText.slice(0, -1);
            return;
    
        }

       else if (value === "log") {
    display.innerText += "log("; 
    return;
}

else if (value === "=") {
    try {
        let expr = display.innerText;

        // ---------- Auto-close missing brackets for log( and √( ----------

        // Count open log(
        let openLog = (expr.match(/log\(/g) || []).length;

        // Count open √(
        let openRoot = (expr.match(/√\(/g) || []).length;

        // Total opened special brackets
        let openTotal = openLog + openRoot;

        // Count actual closing brackets
        let closeTotal = (expr.match(/\)/g) || []).length;

        // Add missing ')' at the END
        while (closeTotal < openTotal) {
            expr += ")";
            closeTotal++;
        }

        // ---------- Replace functions ----------

        // Replace log(x) → Math.log(x)
        expr = expr.replace(/log\(([^)]+)\)/g, 'Math.log($1)');

        // Replace √(x) → Math.sqrt(x)
        expr = expr.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');

        // Replace √x → Math.sqrt(x)  (WITHOUT brackets)
        expr = expr.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');

        // ---------- Evaluate Final Expression ----------
        display.innerText = eval(expr);

    } catch (err) {
        display.innerText = "Error";
    }
    return;
}

       else if(value==="√"){
         display.innerText += "√";
    return;

       }

/*
else if (value === "log") {
    display.innerText += "log(";
    return;
}

else if (value === "=") {
    try {
        let expr = display.innerText;

        // Auto-close any open log(
        let openLogs = (expr.match(/log\(/g) || []).length;
        let closeLogs = (expr.match(/\)/g) || []).length;

        // Add missing ) for log(
        while (closeLogs < openLogs) {
            expr += ")";
            closeLogs++;
        }

        // Replace log(x) with Math.log(x)
        expr = expr.replace(/log\(([^)]+)\)/g, 'Math.log($1)');

        // Evaluate final expression
        display.innerText = eval(expr);

    } catch (err) {
        display.innerText = "Error";
    }
    return;
}
*/

       
        display.innerText += value;
    });
});
function clearSrc() {
          display.innerText="";
}