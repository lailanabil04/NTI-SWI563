const logger = (req, res, next) => {
  const currentTime = new Date().toLocaleString();

  console.log("Request received at:", currentTime);

  res.setHeader("X-Request-Time", currentTime);

  next();
};

export default logger;
