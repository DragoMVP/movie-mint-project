export const createSeatLayout = (rows = 10, cols = 10, basePrice = 250) => {
  const seats = [];

  for (let row = 0; row < rows; row += 1) {
    const rowLabel = String.fromCharCode(65 + row);

    for (let col = 1; col <= cols; col += 1) {
      seats.push({
        code: `${rowLabel}${col}`,
        row: rowLabel,
        number: col,
        type: row < 2 ? "premium" : row < 6 ? "standard" : "economy",
        price:
          row < 2 ? basePrice + 120 : row < 6 ? basePrice + 40 : basePrice,
        status: "available",
        lockedUntil: null,
      });
    }
  }

  return seats;
};

export const normalizeSeatState = (seat, userId = null) => {
  if (
    seat.status === "locked" &&
    seat.lockedUntil &&
    new Date(seat.lockedUntil).getTime() <= Date.now()
  ) {
    return {
      ...seat,
      status: "available",
      lockedUntil: null,
      lockedBy: null,
    };
  }

  if (seat.status === "locked" && userId && String(seat.lockedBy) === String(userId)) {
    return {
      ...seat,
      status: "selected",
    };
  }

  return seat;
};
