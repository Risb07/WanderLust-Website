// function wrapAsync(fn) {
//   return function (req, res, next) {
//     fn(req, res, next).catch(next);
//   };
// }
// module.exports = wrapAsync;
// // This utility function wraps async route handlers to catch errors and pass them to the next middleware.

module.exports = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};
