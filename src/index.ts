import { PeerServer } from "peer";

const prefixes = [
    // Globe / TM / GOMO
    "917", "915", "916", "926", "927", "935", "945", "956", "965", "966", "976", "977", "995",
    // Smart / TNT / Sun
    "918", "919", "920", "921", "928", "929", "908", "961", "981", "998", "999",
    // DITO
    "991", "992", "993", "994"
];

const server = PeerServer({
    port: 9000,
    path: "/peer/",
    generateClientId: () => {
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const number = String(Math.floor(Math.random() * 10000000)).padStart(7, '0');

        return `0${prefix}${number}`;
    }
})