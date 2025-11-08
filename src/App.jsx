import MyDetails from './MyDetails';
import AlertBox from './components/AlertBox/AlertBox';
import MyButton from './components/Button/Button';
import LoginPanel from './components/LoginPanel/LoginPanel';

const App = () => {
  const user = {
    name: 'Sana',
    age: 22,
    city: 'San Antonio',
    dob: '02-10-2003',
  };

  const alertMessages = {
    success: 'You did it!',
    error: 'Something went wrong.',
    warning: "Just a Heads Up!",
  };

  return (
    <div>
      <h1>User Details</h1>
      <MyDetails user={user} />
      <MyButton />
      
      <AlertBox type="success" message={alertMessages.success} />
      <AlertBox type="error" message={alertMessages.error} />
      <AlertBox type="warning" message={alertMessages.warning} />

      <hr/>
      <LoginPanel />
    </div>
  );
};

export default App;
