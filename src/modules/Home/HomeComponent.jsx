import React, { useState, useEffect } from "react";
import styled from "styled-components";
import OverViewComponent from "./OverViewComponent";
import TransactionComponent from "./TransactionComponent";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 30px 0 10px;
  font-family: Montserrat;
  max-width: 360px;
  padding: 10px 18px;
  width: 90%;
`;

const HomeComponent = () => {
  const [transactions, UpdateTransaction] = useState([]);
  const [expense, UpdateExpense] = useState(0);
  const [income, updateIncome] = useState(0);

  const addTransaction = (payload) => {
    const transactionArray = [...transactions];
    transactionArray.push(payload);
    UpdateTransaction(transactionArray);
  };

  const calculateBalance = () => {
    let exp = 0;
    let inc = 0;

    transactions.forEach((payload) => {
      payload.type === "EXPENSE"
        ? (exp += payload.amount)
        : (inc += payload.amount);
    });

    UpdateExpense(exp);
    updateIncome(inc);
  };

  useEffect(() => {
    calculateBalance();
  }, [transactions]);

  return (
    <Container>
      <OverViewComponent
        addTransaction={addTransaction}
        expense={expense}
        income={income}
      />

      <TransactionComponent transactions={transactions} />
    </Container>
  );
};

export default HomeComponent;
