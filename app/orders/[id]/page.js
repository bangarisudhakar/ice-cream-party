
export default async function OrderDetails({ params }) {
  const { id } = await params;

  return (
    <main className="page-section container">
      <div className="page-heading">
        <p className="eyebrow">ORDER CONFIRMATION</p>
        <h1>
          Your order <em>details</em>
        </h1>
        <p>Your order reference is displayed below.</p>
      </div>

      <div className="panel">
        <h2>Order ID</h2>
        <p>{id}</p>

        <p>
          Thank you for choosing our Ice Cream Party platform!
        </p>

        <a className="button button-dark" href="/">
          Back to Home
        </a>
      </div>
    </main>
  );
}
