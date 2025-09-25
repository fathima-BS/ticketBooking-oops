// User class
var User = /** @class */ (function () {
    function User(id, name) {
        this.id = id;
        this.name = name;
    }
    User.prototype.getDetails = function () {
        return "User ID: ".concat(this.id, ", Name: ").concat(this.name);
    };
    User.prototype.getName = function () {
        return this.name;
    };
    return User;
}());
// Ticket class
var Ticket = /** @class */ (function () {
    function Ticket(event, price) {
        this.available = true;
        this.event = event;
        this.price = price;
    }
    Ticket.prototype.getEvent = function () {
        return this.event;
    };
    Ticket.prototype.getPrice = function () {
        return this.price;
    };
    Ticket.prototype.isAvailable = function () {
        return this.available;
    };
    Ticket.prototype.setAvailability = function (status) {
        this.available = status;
    };
    return Ticket;
}());
// Booking class
var Booking = /** @class */ (function () {
    function Booking(user, ticket) {
        this.user = user;
        this.ticket = ticket;
    }
    Booking.prototype.bookTicket = function () {
        if (!this.ticket.isAvailable()) {
            console.log("Sorry, ".concat(this.ticket.getEvent(), " is already booked."));
            return;
        }
        this.ticket.setAvailability(false);
        console.log("".concat(this.user.getName(), " booked a ticket for ").concat(this.ticket.getEvent(), " at \u20B9").concat(this.ticket.getPrice(), "."));
    };
    Booking.prototype.cancelTicket = function () {
        if (this.ticket.isAvailable()) {
            console.log("No booking found for ".concat(this.ticket.getEvent(), "."));
            return;
        }
        this.ticket.setAvailability(true);
        console.log("".concat(this.user.getName(), " canceled the ticket for ").concat(this.ticket.getEvent(), "."));
    };
    Booking.prototype.showBookingDetails = function () {
        var status = this.ticket.isAvailable() ? "Not Booked" : "Booked";
        console.log("Booking Details -> ".concat(this.user.getDetails(), ", Event: ").concat(this.ticket.getEvent(), ", Status: ").concat(status));
    };
    return Booking;
}());
// Example usage
var user1 = new User(1, "Alice");
var ticket1 = new Ticket("Movie: Avengers", 250);
var booking1 = new Booking(user1, ticket1);
booking1.bookTicket();
booking1.showBookingDetails();
booking1.cancelTicket();
booking1.showBookingDetails();
