import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";


export default function Index() {
  return (
    <View style={styles.container}>

      <View style={styles.grid}>
        <Link href="/page2" style={styles.link}>
          <Text style={styles.linkText}>ไปหน้าที่2</Text>
        </Link>

        <Link href="/flexbox/ex01" style={styles.link}>
          <Text style={styles.linkText}>Ex01</Text>
        </Link>

        <Link href="/flexbox/ex02" style={styles.link}>
          <Text style={styles.linkText}>Ex02</Text>
        </Link>

        <Link href="/flexbox/ex03" style={styles.link}>
          <Text style={styles.linkText}>Ex03</Text>
        </Link>

        <Link href="/flexbox/ex04" style={styles.link}>
          <Text style={styles.linkText}>Ex04</Text>
        </Link>

        <Link href="/flexbox/ex05" style={styles.link}>
          <Text style={styles.linkText}>Ex05</Text>
        </Link>

        <Link href="/flexbox/ex06" style={styles.link}>
          <Text style={styles.linkText}>Ex06</Text>
        </Link>

        <Link href="/flexbox/ex07" style={styles.link}>
          <Text style={styles.linkText}>Ex07</Text>
        </Link>

        <Link href="/flexbox/ex08" style={styles.link}>
          <Text style={styles.linkText}>Ex08</Text>
        </Link>

        <Link href="/flexbox/ex09" style={styles.link}>
          <Text style={styles.linkText}>Ex09</Text>
        </Link>

        <Link href="/flexbox/ex10" style={styles.link}>
          <Text style={styles.linkText}>Ex10</Text>
        </Link>

        <Link href="/flexbox/ex11" style={styles.link}>
          <Text style={styles.linkText}>Ex11</Text>
        </Link>

        <Link href="/flexbox/ex12" style={styles.link}>
          <Text style={styles.linkText}>Ex12</Text>
        </Link>

         <Link href="/resort" style={styles.link}>
          <Text style={styles.linkText}>resort</Text>
        </Link>

        <Link href="/home" style={styles.link}>
          <Text style={styles.linkText}>home</Text>
        </Link>

      </View>
  
    </View>
   

  );
  
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",       // ⭐ ทำให้ปุ่มล้นลงบรรทัดใหม่
    justifyContent: "center",
  },

  link: {
    width: "45%",           // ⭐ 2 ปุ่มต่อ 1 แถว
    backgroundColor: "#4A90E2",
    padding: 16,
    margin: 8,
    borderRadius: 10,
    alignItems: "center",
  },

  linkText: {
    color: "#fff",
    fontSize: 16,
  },
});
