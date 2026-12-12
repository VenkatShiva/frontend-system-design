import { title } from "node:process";

const data = {
  authors: [
    {
      id: "1",
      name: "Shivaji",
      bookIds: ["1", "3"],
    },
    {
      id: "2",
      name: "Buddi",
      bookIds: ["2"],
    },
  ],
  books: [
    {
      id: "1",
      title: "Namaste Shivaji",
      publishedYear: 2026,
      authorId: "1",
    },
    {
      id: "2",
      title: "Namaste Buddi",
      publishedYear: 2026,
      authorId: "2",
    },
    {
      id: "3",
      title: "Namaste World",
      publishedYear: 2026,
      authorId: "1",
    },
  ],
};

export const resolvers = {
  Book: {
    author: (parent, args, context, info) => {
      return data.authors.find((auth) => parent.authorId === auth.id);
    },
  },
  Author: {
    books: (parent, args, context, info) => {
      return data.books.filter((book) => parent.bookIds.includes(book.id));
    },
  },
  Query: {
    authors: () => {
      return data.authors;
    },
    books: () => {
      return data.books;
    },
  },
  Mutation: {
    addBook: (parent, args, context, info) => {
      const newBookId = data.books.length + 1 + "";
      const newBook = {
        id: newBookId,
        title: args.title,
        publishedYear: 2026,
        authorId: args.authorId,
      };
      data.books.push(newBook);
      data.authors
        .find((auth) => auth.id === args.authorId)
        ?.bookIds.push(newBookId);
      return newBook;
    },
  },
};
