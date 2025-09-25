// User class
class User {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getDetails(): string {
        return `User ID: ${this.id}, Name: ${this.name}`;
    }

    getName(): string {
        return this.name;
    }
}

// Ticket class
class Ticket {
    private event: string;
    private price: number;
    private available: boolean = true;

    constructor(event: string, price: number) {
        this.event = event;
        this.price = price;
    }

    getEvent(): string {
        return this.event;
    }

    getPrice(): number {
        return this.price;
    }

    isAvailable(): boolean {
        return this.available;
    }

    setAvailability(status: boolean): void {
        this.available = status;
    }
}

// Booking class
class Booking {
    private user: User;
    private ticket: Ticket;

    constructor(user: User, ticket: Ticket) {
        this.user = user;
        this.ticket = ticket;
    }

    bookTicket(): void {
        if (!this.ticket.isAvailable()) {
            console.log(`Sorry, ${this.ticket.getEvent()} is already booked.`);
            return;
        }
        this.ticket.setAvailability(false);
        console.log(`${this.user.getName()} booked a ticket for ${this.ticket.getEvent()} at ₹${this.ticket.getPrice()}.`);
    }

    cancelTicket(): void {
        if (this.ticket.isAvailable()) {
            console.log(`No booking found for ${this.ticket.getEvent()}.`);
            return;
        }
        this.ticket.setAvailability(true);
        console.log(`${this.user.getName()} canceled the ticket for ${this.ticket.getEvent()}.`);
    }

    showBookingDetails(): void {
        const status = this.ticket.isAvailable() ? "Not Booked" : "Booked";
        console.log(`Booking Details -> ${this.user.getDetails()}, Event: ${this.ticket.getEvent()}, Status: ${status}`);
    }
}

// Example usage
const user1 = new User(1, "Alice");
const ticket1 = new Ticket("Movie: Avengers", 250);

const booking1 = new Booking(user1, ticket1);

booking1.bookTicket();
booking1.showBookingDetails();

booking1.cancelTicket();
booking1.showBookingDetails();
