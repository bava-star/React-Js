import bg from "./assets/banner.webp";

const style = {
  page: {
    width: "100%",
    height: "100vh",
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "400px",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
  },
};

export default style;