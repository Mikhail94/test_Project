type RestfulBookerData = {
    firstname? : string;
    lastname? : string,
    totalprice? : number,
    depositpaid? : boolean,
    bookingdates? : {
    checkin? : string,
    checkout? : string,
        },
    additionalneeds? : string,
};

export function createRestfulBookerData(overrides: RestfulBookerData = {}) {
    return {
        firstname: "John",
        lastname: "Doe",
        totalprice: 123,
        depositpaid: true,
        additionalneeds: "Breakfast",
        ...overrides,
        bookingdates: {
            checkin: "2026-01-01",
            checkout: "2026-01-02",
            ...overrides.bookingdates,
        },
    };
};

export const invalidID = '9999999999999999';
