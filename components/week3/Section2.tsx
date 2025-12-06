import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
export default function Section2() {
    return (   
    <View style={{ marginTop : -25 , padding : 5, borderWidth : 1, borderColor : 'gray', borderRadius : 20,backgroundColor : 'white',marginHorizontal : 15}}> 
        
        <View style={{ padding : 20  }}>               
            <View style={{ flexDirection : "row", justifyContent : "center", marginTop : 10  }}>
                <Text style={{ fontSize : 30 }}>Hilton San Francisco</Text>
            </View>

            <View style={{ flexDirection : "row", justifyContent : "center", marginTop : 10  }}>
                <View style={{ flexDirection : "row" }}>
                    <FontAwesome name="star" size={20} color="orange" />
                    <FontAwesome name="star" size={20} color="orange" />
                    <FontAwesome name="star" size={20} color="orange" />
                    <FontAwesome name="star" size={20} color="orange" />
                    <FontAwesome name="star-half" size={20} color="orange" />
                </View>
            </View>

            <View style={{ flexDirection : "row", justifyContent : "center", marginTop : 10  }}>
                <Text  style={{ fontSize : 15,textAlign: "center"}} >Facilities provided may range from a modest quality mattress in a small room to large suites
</Text>
            </View>
        </View>  
    </View>      
    );
}
