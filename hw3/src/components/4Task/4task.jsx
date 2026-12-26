export const FourthTask = ({ transactions }) => {
  return (
    <table className="transaction-history">
      <thead className="array">
        <tr>
          <th className="type">Type</th>
          <th className="amount">Amount</th>
          <th className="currency">Currency</th>
        </tr>
      </thead>

      <tbody className="transaction-list">
        {transactions.map(({ type, amount, currency, id }) => {
          return (
            <tr className="transaction-item" key={id}>
              <td className="transaction-type">{type}</td>
              <td className="transaction-amount">{amount}</td>
              <td className="transaction-currency">{currency}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
