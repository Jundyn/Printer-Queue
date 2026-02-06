// ================================================================================
// Printer Queue Implementation
// ================================================================================
  
class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(item) {
        this.items.push(item);
    }

    dequeue() {
        if (this.isEmpty()) return null;
        return this.items.shift();
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    print() {
        return this.items.map(job => `${job.name} (${job.pages} pages)`).join(', ');
    }
}
// ==================================================================
// Printer Queue Simulation
// ==================================================================
class PrinterQueue {
    constructor() {
        this.queue = new Queue();
    }

    addJob(name, pages) {
        const job = { name, pages };
        this.queue.enqueue(job);
        console.log(`Added print job: ${name} (${pages} pages)`);
    }

    processJob() {
        if (this.queue.isEmpty()) {
            console.log("No print jobs to process.");
            return;
        }
        const job = this.queue.dequeue();
        console.log(`Processing print job: ${job.name} (${job.pages} pages)`);
    }

    printQueue() {
        if (this.queue.isEmpty()) {
            console.log("Printer queue is empty.");
            return;
        }
        console.log("Current print queue:");
        this.queue.items.forEach(job => {
            console.log(`- ${job.name} (${job.pages} pages)`);
        });
    }
}

// ============================================================================================
// Testing the Printer Queue
// ============================================================================================
const printer = new PrinterQueue();

printer.addJob("Alice", 10);
printer.addJob("Bob", 5);
printer.addJob("Charlie", 20);

printer.printQueue();

printer.processJob();
printer.processJob();

printer.printQueue();


  
