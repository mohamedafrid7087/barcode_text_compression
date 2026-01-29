import React, { Fragment, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { ListData } from './file-uploader';
import { Text, SectionList, SafeAreaView, StyleSheet, StatusBar, View, } from 'react-native';

type dataProps =
    PropsWithChildren<{
        data: ListData[];
    }>;

function FileCompressionStats({ data }: dataProps) {
    return (
        <>
            <SafeAreaView style={styles.container}>
                {data ? <Text style={styles.statsHeader}>{`Compression statistics`} </Text> : null}

                {
                    data && data.map(((item: ListData, index: number) => {
                        return <Fragment key={`stats-${index}`}>
                            <Text key={`header-${index}`} style={styles.headers}>{`${item.header}`} </Text>
                            <Text key={`row-${index}`} style={styles.data}>{`${item.row}`} </Text>
                        </Fragment>
                    }))
                }

            </SafeAreaView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    item: {
        backgroundColor: '#f9c2ff',
        padding: 20,
        marginVertical: 8,
    },
    header: {
        fontSize: 32,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
    },
    headers: {
        fontSize: 20,
        backgroundColor: '#1f1f1f',
        fontWeight: '500',
        color: 'white',
        borderRadius: 11,
        padding: 4,
        margin: 1
    },
    data: {
        fontSize: 19,
        fontWeight: '500',
        color: 'black',
        borderRadius: 5,
        padding: 10,
        margin: 3
    },
    statsHeader: {
        fontSize: 29,
        fontWeight: '500',
        color: 'black',
        borderRadius: 5,
        margin: 3,
        padding: 5
    }
});

export default FileCompressionStats;