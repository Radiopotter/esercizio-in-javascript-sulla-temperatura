let temperatura = 25;
let messaggio;

// IF...ELSE
if (temperatura < -10) {
    messaggio = "copriti... ancora ti raffreddi";
} else if (temperatura < 0) {
    messaggio = "non è tanto il freddo quanto l'umidità";
} else if (temperatura < 20) {
    messaggio = "non ci sono più le mezze stagioni";
} else if (temperatura >= 30) {
    messaggio = "lu mare, lu sole, lu ientu";
} else {
    messaggio = "mi dia una Peroni sudata";
}

console.log("Risultato con if...else: " + messaggio);

// SWITCH...CASE
switch (true) {
    case (temperatura < -10):
        messaggio = "copriti... ancora ti raffreddi";
        break;
    case (temperatura < 0):
        messaggio = "non è tanto il freddo quanto l'umidità";
        break;
    case (temperatura < 20):
        messaggio = "non ci sono più le mezze stagioni";
        break;
    case (temperatura >= 30):
        messaggio = "lu mare, lu sole, lu ientu";
        break;
    default:
        messaggio = "mi dia una Peroni sudata";
}

console.log("Risultato con switch...case: " + messaggio);