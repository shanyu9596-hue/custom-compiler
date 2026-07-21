function lexer(input) {
    let cursor = 0;
    let tokens = [];

    while (cursor < input.length) {
        let char = input[cursor];

        if (/\s/.test(char)) {
            cursor++;
            continue;
        }

        if (/[a-zA-Z]/.test(char)) {
            let word = "";

            while (char && /[a-zA-Z]/.test(char)) {
                word += char;
                char = input[++cursor];
            }

            if (word === "ye" || word === "bol") {
                tokens.push({ type: "keyword", value: word });
            } else {
                tokens.push({ type: "identifier", value: word });
            }

            continue;
        }

        if (/[0-9]/.test(char)) {
            let num = "";

            while (char && /[0-9]/.test(char)) {
                num += char;
                char = input[++cursor];
            }

            tokens.push({
                type: "number",
                value: parseInt(num)
            });

            continue;
        }

        if (/[\+\-\*\/=]/.test(char)) {
            tokens.push({
                type: "operator",
                value: char
            });

            cursor++;
            continue;
        }

        throw new Error("Unknown character: " + char);
    }

    return tokens;
}

function parser(tokens) {
    const ast = {
        type: "program",
        body: []
    };

    while (tokens.length > 0) {
        let token = tokens.shift();

        if (token.type === "keyword" && token.value === "ye") {
            let declaration = {
                type: "declaration",
                name: tokens.shift().value,
                value: null
            };

            if (
                tokens.length > 0 &&
                tokens[0].type === "operator" &&
                tokens[0].value === "="
            ) {
                tokens.shift();

                let expression = "";

                while (
                    tokens.length > 0 &&
                    !(tokens[0].type === "keyword")
                ) {
                    expression += tokens.shift().value + " ";
                }

                declaration.value = expression.trim();
            }

            ast.body.push(declaration);
        }

        else if (token.type === "keyword" && token.value === "bol") {
            ast.body.push({
                type: "print",
                value: tokens.shift().value
            });
        }
    }

    return ast;
}

function codeGen(node) {
    switch (node.type) {

        case "program":
            return node.body.map(codeGen).join("\n");

        case "declaration":
            return `const ${node.name} = ${node.value};`;

        case "print":
            return `console.log(${node.value});`;

        default:
            throw new Error("Unknown node type: " + node.type);
    }
}

function compiler(input) {
    const tokens = lexer(input);
    const ast = parser(tokens);
    const executableCode = codeGen(ast);
    return executableCode;
}

function runner(input) {
    eval(input);
}

const code = `
ye x = 10
ye y = 20
ye sum = x / y
bol sum
`

const jsCode = compiler(code);

console.log(jsCode);

runner(jsCode);
//https://www.freecodecamp.org/news/the-programming-language-pipeline-91d3f449c919/
//https://hackernoon.com/building-your-own-programming-language-from-scratch\
//https://hackernoon.com/building-your-own-programming-language-from-scratch