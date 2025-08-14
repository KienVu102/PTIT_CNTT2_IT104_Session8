enum weekDays {
    Monday = "Monday",
    Tuesday = "Tuesday",
    Wednesday = "Wednesday",
    Thursday = "Thursday",
    Friday = "Friday",
    Saturday = "Saturday",
    Sunday = "Sunday",
}

for (const day in weekDays) {
    if (Object.prototype.hasOwnProperty.call(weekDays, day)) {
        console.log(weekDays[day as keyof typeof weekDays]);
    }
}