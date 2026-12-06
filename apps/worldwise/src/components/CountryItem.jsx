import styles from "./CountryItem.module.css";

function CountryItem({ Country,key }) {
  return (
    <li className={styles.countryItem}>
      <span>{Country.emoji}</span>
      <span>{Country.country}</span>
    </li>
  );
}

export default CountryItem;
