import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text, Image, ScrollView } from 'react-native';
import { Header } from '@rneui/base';
import { useNavigation } from '@react-navigation/core'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { auth } from '../utilities/firebase'

export default function HomeScreen() {
    const navigation = useNavigation();

    //Logout user from Firebase authentication and redirect to the login screen
    const handleSignOut = () => {
        auth
            .signOut()
            .then(() => {
                navigation.replace('Login');
            })
            .catch(error => alert(error.message));
    };

    //Returning header with logo, application position, and logout button
    //Application introduction text with logos and button to add a new bird sighting 
    return (
        <View style={styles.container}>
            <Header
                backgroundColor='#ed7014'
                leftComponent={<Image source={require("../assets/birds.png")} style={styles.logo} />}
                centerComponent={{ text: 'Home', style: { color: 'black', fontSize: 24 } }}
                rightComponent={<MaterialCommunityIcons name="logout" size={30} onPress={handleSignOut} color="black" />}
            />
            <ScrollView contentContainerStyle={{ alignItems: 'center', justifyContent: 'center' }}>
                <View style={styles.textBox}>
                    <Image
                        source={require("../assets/birds.png")}
                        style={{ width: '100%', height: undefined, aspectRatio: 3.2, alignSelf: 'center', resizeMode: 'contain', tintColor: 'black' }}
                    />
                    <Text style={styles.paragraph}>The journal application for bird enthusiasts.
                        You can record and keep track of your bird sightings, view your
                        recent sightings with detailed information about the birds, and discover new sightings
                        from other bird watchers in your house!
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.buttonContainer}
                    onPress={() => navigation.navigate('AddSighting')}
                >
                    <Text style={styles.buttonText}>Add Sighting</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

//Styling
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textBox: {
        backgroundColor: '#ed7014',
        padding: 25,
        paddingTop: 130,
        paddingBottom: 130,
        borderRadius: 5,
        marginHorizontal: 6,
        marginVertical: 7,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.40,
    },
    highlightBox: {
        backgroundColor: '#ed7014',
        padding: 10,
        borderRadius: 5,
        marginHorizontal: 6,
        marginVertical: 5,
    },
    paragraph: {
        color: 'black',
        fontSize: 16,
        textAlign: 'center',
    },
    logo: {
        width: 30,
        height: 30,
        tintColor: 'black',
        resizeMode: 'contain',
    },
    buttonContainer: {
        backgroundColor: '#ed7014',
        padding: 11,
        marginBottom: 11,
        borderRadius: 5,
        width: '97%',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.40,
    },
    buttonText: {
        color: 'black',
        fontSize: 18,
        fontWeight: 'bold',
    },
});