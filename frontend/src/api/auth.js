export const loginUser = async ({ email, password }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (
        email === "eve.holt@reqres.in" &&
        password === "cityslicka"
      ) {
        resolve({ token: "dummy-jwt-token" });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1000);
  });
};
