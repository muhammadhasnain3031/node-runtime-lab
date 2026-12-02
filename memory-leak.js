const users = [];

globalThis.users = users;
let count = 0;
const intervalId = setInterval(() => {
    for(let i=0; i < 5; i++){
        users.push({
            id : ++count,
            name : 'Ali',
            age : 25
        })
    }
    console.log('Total users : ',users.length);
    console.log('Heap Used : ', (process.memoryUsage().heapUsed /1024 / 1024 ).toFixed(2),'MB')
}, 10000);
setTimeout(() => {
    clearInterval(intervalId);
    console.log('stopped safely')
}, 600000);