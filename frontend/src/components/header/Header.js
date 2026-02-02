import React, { useState, useEffect } from "react";
import styles from "./Header.module.css";
import Logo from "../../images/Logo-Dark.png";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import { auth, db } from "../../Firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

const Header = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const openDashboard = () => {
    navigate("/try-it-out");
  };

  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        fetchUsername(user.uid);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const fetchUsername = async (userId) => {
    const userDocRef = doc(db, "Users", userId);

    try {
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        const userData = docSnap.data();
        setUsername(userData.username);
      } else {
        console.error("No User Data Exists");
      }
    } catch (error) {
      console.error("Error fetching user data: ", error);
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src={Logo} alt="Logo" />
      </div>

      <div
        className={
          showMenu ? `${styles.menu} ${styles.mobilemenu}` : styles.menu
        }
      >
        <ul>
          <li>
            <RouterLink to="/">Home</RouterLink>
          </li>
          <li>
            <RouterLink to="/about">About</RouterLink>
          </li>

          {user ? (
            <>
              <li onClick={handleLogout}>
                <RouterLink to="/">Sign Out</RouterLink>
              </li>
              <li>
                <RouterLink to="/dashboard">{username}</RouterLink>
              </li>
            </>
          ) : (
            <>
              <li>
                <RouterLink to="/signup">Sign Up</RouterLink>
              </li>
              <li>
                <RouterLink to="/signin">Sign In</RouterLink>
              </li>
            </>
          )}
        </ul>
      </div>
      <div className={styles.button}>
        <button onClick={openDashboard}>Try It Out!</button>
        <div className={styles.dropdownmenu}>
          <a href="#" title="Home" onClick={() => setShowMenu(!showMenu)}>
            <i className="ri-menu-3-line" style={{ fontSize: "1.5rem" }}></i>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
