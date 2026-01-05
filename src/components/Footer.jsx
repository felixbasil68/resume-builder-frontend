import React from 'react'

function Footer() {
  return (
    <>
      <footer style={styles.footer}>
        <p style={styles.text}>
          © {new Date().getFullYear()} RBuilder  — All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

const styles = {
  footer: {
    width: "100%",
    backgroundColor: "#f1f1f1",
    padding: "12px 0",
    textAlign: "center",
    marginTop: "40px",
  },
  text: {
    margin: 0,
    color: "#555",
    fontSize: "14px",
  }
};

export default Footer;
