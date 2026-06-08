export const dashboardCard_style = {
  /* src/DashboardCards.css */
  dashboard: {
    display: "flex",
    justifyContent: "space-around",
    gap: "20px",
    flexWrap: "wrap",
    padding: "20px",
  },

  card: {
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    width: "250px",
    padding: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardContent: {
    display: "flex",
    flexDirection: "column"
  },

  cardTitle: {
    fontSize: "14px",
    color: "gray",
    marginBottom: "10px",
  },

  cardValue: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#212121",
  },

  cardIcon: {
    width: "40px",
    height: "40px",
  },

  cardSubtext: {
    fontSize: "12px",
    color: "gray",
    marginTop: "5px",
  },

  cardChangePositive: {
    color: "green",
    fontSize: "14px",
  },

  cardChangeNegative: {
    color: "red",
    fontSize: "14px"
  }

};
