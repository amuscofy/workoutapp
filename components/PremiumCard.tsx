import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from './Themed';

interface PremiumCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    colors?: [string, string, ...string[]];
}

export default function PremiumCard({ children, style, colors = ['#1F2937', '#111827'] }: PremiumCardProps) {
    return (
        <LinearGradient
            colors={colors}
            style={[styles.card, style]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 20,
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
});
