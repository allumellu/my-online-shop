// /pages/dashboard.js
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addShop } from '../store/shopSlice'; // Import the addShop action
import styles from '../styles/dashboard.module.css'; // Import the CSS module

export default function Dashboard() {
  const dispatch = useDispatch(); // Access the dispatch function from Redux
  const [shopName, setShopName] = useState(''); // State for storing the shop name

  // Function to handle adding the shop
  const handleAddShop = () => {
    if (shopName.trim()) { // Check if shopName is not empty
      dispatch(addShop({ name: shopName, id: Date.now() })); // Dispatch the action
      setShopName(''); // Clear the input field after adding the shop
    } else {
      alert('Please enter a shop name'); // Alert if input is empty
    }
  };

  return (
    <div className={styles.dashboard}>
      <h1>Shopkeeper Dashboard</h1>
      <input
        type="text"
        className={styles.inputField}
        value={shopName}
        onChange={(e) => setShopName(e.target.value)} // Update the input state
        placeholder="Enter Shop Name"
      />
      <button className={styles.addButton} onClick={handleAddShop}>
        Add Shop
      </button>
    </div>
  );
}
