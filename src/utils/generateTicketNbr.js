export default function generateTicketNbr() {
    let randomNumber = '';
    for (let i = 0; i < 13; i++) {
        randomNumber += Math.floor(Math.random() * 10);
    }
    return randomNumber;
}