function prepared(books, borrowed, rejected) {
  let result = { books: books, borrowed: borrowed, rejected: rejected };
  return result;
}

function processLoans(books, requests) {
  let count = 0;
  const borrowed = [];
  const rejected = [];
  for (let i = 0; i < requests.length; i++) {
    for (let j = 0; j < books.length; j++) {
      if (requests[i] === books[j].id) {
        count++;
      }
    }

    if (count === 0) {
      rejected.push({ id: requests[i], reason: "Not Found" });
    }
    count = 0;
  }
  for (let i = 0; i < requests.length; i++) {
    for (let j = 0; j < books.length; j++) {
      if (requests[i] === books[j].id && books[j].copies == 0) {
        rejected.push({ id: books[j].id, reason: "Out of Stock" });
      } else if (requests[i] === books[j].id) {
        books[j].copies = books[j].copies - 1;
        borrowed.push(books[j].id);
      }
    }
  }

  result = prepared(books, borrowed, rejected);
  return result;
}

const books = [];
const requests = [101, 102, 103, 104];

console.log(processLoans(books, requests));
