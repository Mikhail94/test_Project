type BookingOverrides = {
    bookingdates?: {
        checkin?: string;
        checkout?: string;
    };
    depositpaid?: boolean;
    email?: string;
    firstname?: string;
    lastname?: string;
    phone?: string;
    roomid?: number;
};

const MS_PER_DAY = 86400000;

function randomFutureDate(maxDaysAhead = 1000): Date {
    const daysOffset = Math.floor(Date.now() / 1000) % maxDaysAhead;
    return new Date(Date.now() + daysOffset * MS_PER_DAY);
};

export function createBookingData(overrides: BookingOverrides = {}) {
    const checkinDate = randomFutureDate();
    const checkoutDate = new Date(checkinDate.getTime() + MS_PER_DAY);

    return {
        depositpaid: false,
        email: "johnDow@gmail.com",
        firstname: 'John',
        lastname: 'Dow',
        phone: "20455555555",
        roomid: Math.floor(Math.random() * 100) + 1,
        ...overrides,
        bookingdates: {
            checkin: checkinDate.toISOString().split('T')[0],
            checkout: checkoutDate.toISOString().split('T')[0],
            ...overrides.bookingdates,
        },
    };
}
