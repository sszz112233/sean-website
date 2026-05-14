import { FaFacebook, FaLinkedin } from "react-icons/fa"
export default function Contact() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f6efe7",
        padding: "80px 10%",
        fontFamily: "Arial",
        color: "#1f1a17",
      }}
    >
      <h1
        style={{
          color: "#8b6f56",
          fontSize: "48px",
          marginBottom: "20px",
        }}
      >
        Contact Me
      </h1>

      <p style={{ marginBottom: "40px", fontSize: "18px" }}>
        Fill out the form below and I’ll get back to you as soon as possible.
      </p>
      

      <div
  style={{
    position: "relative",
    maxWidth: "600px",
  }}
>
  <form
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    }}
  >
        <input
          type="text"
          placeholder="Your Name"
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={inputStyle}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          style={inputStyle}
        />

        <textarea
          placeholder="Your Message"
          maxLength="200"
          rows="6"
          style={textareaStyle}
        ></textarea>

        <button
          type="submit"
          style={buttonStyle}
        >
          Send Message
        </button>
      </form>
      
      <div
  style={{
    position: "absolute",
    right: "-90px",
    top: "50%",
    transform: "translateY(-50%)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  }}
>
  <a
    href="https://www.facebook.com/profile.php?id=61589446903117"
    target="_blank"
    rel="noreferrer"
    style={{
      color: "#8b6f56",
      fontSize: "42px",
    }}
  >
    <FaFacebook />
  </a>

  <a
    href="https://www.linkedin.com/in/sean-llausas/"
    target="_blank"
    rel="noreferrer"
    style={{
      color: "#8b6f56",
      fontSize: "42px",
    }}
  >
    <FaLinkedin />
  </a>
</div>
</div>
</div>
  )
}

const inputStyle = {
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
}

const textareaStyle = {
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
  resize: "none",
}

const buttonStyle = {
  background: "#1f1a17",
  color: "white",
  border: "none",
  padding: "16px",
  borderRadius: "10px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
}
