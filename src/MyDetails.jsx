import React from 'react';

const MyName = (props) => {
  const styles = {
    color: "red",
  };

  return <p style = {props.myStyles}> Name: I am {props.name}</p>;
};

const MyAge = (props) => {
  const styles = {
    color: "blue",
  };

  return <p style = {props.myStyles}> Age: I am {props.age} years old</p>;
};

const MyCity = (props) => {
  return <p style = {props.myStyles}> City: I live in {props.city}</p>;
};

const MyDOB = (props) => {
  return <p style = {props.myStyles}> DOB: I was born in {props.dob}</p>;
};

const MyDetails = (props) => {
  const { user } = props;
  const styles = {
    color: "green",
  }

  return (
    <div>
      <MyName myStyles={styles} name={user.name} />
      <MyAge myStyles={styles} age={user.age} />
      <MyCity myStyles={styles} city={user.city} />
      <MyDOB myStyles={styles} dob={user.dob} />
    </div>
  );
};

export default MyDetails;