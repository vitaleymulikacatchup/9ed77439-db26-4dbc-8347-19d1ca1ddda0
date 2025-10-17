export default function App() {
   return (
     <div>
      <div className="container">
  <main>
    <p className="devinfo-container">
      <span className="error-code">
        <strong>500</strong>: SERVER_ERROR
      </span>
      <span className="devinfo-line">
        Code: <code>INTERNAL_SERVER_ERROR</code>
      </span>
      <span className="devinfo-line">
        ID: <code>arn1::xyz8z-1234567890123-abcde123456789</code>
      </span>
    </p>
    <a href="https://example.com/docs/errors/server-error" className="owner-error">
      <div className="note">
        This error has occurred on the server. For more information and troubleshooting, see our documentation.
      </div>
    </a>
  </main>
</div>
     </div>
   );
 }