
// Get method
// import React, { useEffect, useState } from 'react';
// import { FlatList, StyleSheet, Text, View } from 'react-native';

// const Profile = () => {
//   const [data, setData] = useState([]);

//   const getAPIdata = async () => {
//     // const url = "https://jsonplaceholder.typicode.com/posts";
//     // const url = "https://jsonplaceholder.typicode.com/photos";
//     const url = "http://10.250.159.163:5000/users";
//     let result = await fetch(url);
//     result = await result.json();
//     setData(result);
//     console.warn(result);
//   };

//   useEffect(() => {
//     getAPIdata();
//   }, []);

//   const renderItem = ({ item }) => (
//     <View style={styles.itemContainer}>
//       <Text style={styles.idText}>Id: {item.id}</Text>
//       <Text style={styles.idText}>AGE: {item.age}</Text>
//       <Text style={styles.idText}>Name: {item.name}</Text>
//       <Text style={styles.idText}>Email: {item.email}</Text>
//       {/* <Text style={styles.titleText}>Title: {item.title}</Text>
//       <Text style={styles.bodyText}>url: {item.url}</Text>
//       <Text style={styles.bodyText}>thumbnailUrl: {item.thumbnailUrl}</Text> */}

//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>List with API</Text>

//       {/* ✅ FlatList replaces ScrollView + map */}
//       <FlatList
//         data={data}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id.toString()}
//       />
//     </View>
//   );
// };

// export default Profile;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: 10,
//     paddingTop: 20,
//   },
//   header: {
//     fontSize: 35,
//     textAlign: 'center',
//     marginBottom: 10,
//   },
//   itemContainer: {
//     padding: 20,
//     borderBottomColor: 'black',
//     borderBottomWidth: 1,
//   },
//   idText: {
//     fontSize: 25,
//     backgroundColor: '#ddd',
//   },
//   titleText: {
//     fontSize: 20,
//   },
//   bodyText: {
//     fontSize: 15,
//   },
// });



//get method

// import React, { useState } from 'react';
// import {
//   Alert,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';

// const Profile = () => {
//   const [name, setName] = useState('');
//   const [age, setAge] = useState('');
//   const [email, setEmail] = useState('');

//   const API_URL = 'http://10.250.159.163:5000/users'; // ⚠️ Your Flask server IP

//   // ✅ POST API - Add user
//   const addUser = async () => {
//     if (!name || !age || !email) {
//       Alert.alert('Please fill all fields!');
//       return;
//     }

//     try {
//       const response = await fetch(API_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ name, age, email }),
//       });

//       if (response.ok) {
//         Alert.alert('✅ User added successfully!');
//         setName('');
//         setAge('');
//         setEmail('');
//       } else {
//         const errorData = await response.json();
//         Alert.alert('Error:', errorData.error || 'Failed to add user');
//       }
//     } catch (error) {
//       console.error('Error posting user:', error);
//       Alert.alert('Error:', 'Unable to connect to server.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Add User (POST API)</Text>

//       <TextInput
//         placeholder="Enter Name"
//         value={name}
//         onChangeText={setName}
//         style={styles.input}
//       />
//       <TextInput
//         placeholder="Enter Age"
//         value={age}
//         onChangeText={setAge}
//         keyboardType="numeric"
//         style={styles.input}
//       />
//       <TextInput
//         placeholder="Enter Email"
//         value={email}
//         onChangeText={setEmail}
//         keyboardType="email-address"
//         style={styles.input}
//       />

//       <TouchableOpacity style={styles.button} onPress={addUser}>
//         <Text style={styles.buttonText}>Add User</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Profile;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: 15,
//     paddingTop: 40,
//     backgroundColor: '#fff',
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#444',
//     borderRadius: 8,
//     padding: 10,
//     marginVertical: 8,
//     fontSize: 16,
//   },
//   button: {
//     backgroundColor: '#007bff',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//   },
// });



// get and post method 

import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const Profile = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');

  const API_URL = 'http://10.250.159.163:5000/users'; // ⚠️ Use your Flask server IP

  // ✅ GET API - Fetch users
  const getAPIdata = async () => {
    try {
      let result = await fetch(API_URL);
      result = await result.json();
      setData(result);
    } catch (error) {
      console.log('Error fetching users:', error);
    }
  };

  useEffect(() => {
    getAPIdata();
  }, []);

  // ✅ POST API - Add user
  const addUser = async () => {
    if (!name || !age || !email) {
      Alert.alert('Please fill all fields!');
      return;
    }

    try {
      let response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          age,
          email,
        }),
      });

      if (response.ok) {
        const newUser = await response.json();
        Alert.alert('User added successfully!');
        setData([...data, newUser]); // add new user to list
        setName('');
        setAge('');
        setEmail('');
      } else {
        const errorData = await response.json();
        Alert.alert('Error:', errorData.error || 'Failed to add user');
      }
    } catch (error) {
      console.log('Error posting user:', error);
    }
  };

 
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.idText}>Id: {item.id}</Text>
      <Text style={styles.idText}>Name: {item.name}</Text>
      <Text style={styles.idText}>Age: {item.age}</Text>
      <Text style={styles.idText}>Email: {item.email}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add User (POST) + Show List (GET)</Text>

    
      <TextInput
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Enter Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={styles.input}
      />

      {/* 🔹 Add Button */}
      <TouchableOpacity style={styles.button} onPress={addUser}>
        <Text style={styles.buttonText}>Add User</Text>
      </TouchableOpacity>

      {/* 🔹 List of Users */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 20,
backgroundColor: "white",    
  },
  header: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  itemContainer: {
    padding: 15,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
  idText: {
    fontSize: 16,
  },
});

