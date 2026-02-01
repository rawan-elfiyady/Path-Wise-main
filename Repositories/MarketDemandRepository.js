const db = require("../models");
const { Sequelize, MarketDemand, User } = db;
const { Op } = require("sequelize");

async function addMarketDemand(data) {
    try {
        return await MarketDemand.create({
            regionId: data.regionId,
            trackId: data.trackId,
            demandPercentage: data.demandPercentage
        })
    } catch (error) {
        console.error("DB error: ", error);
        throw new Error("Failed to create Market Demand: " + error.message);
    }
}

async function getTrackStatistics(id){
    try {
        return await MarketDemand.findAll({
            where: {trackId: id},
            include: [{ model: Region, as: "region" }] 
        })
    } catch (error) {
        console.error("DB error: ", error);
        throw new Error("Failed to get Track Statistics: " + error.message);
    }
}

async function getRegionStatistics(id){

    try {
        return await MarketDemand.findAll({
            where: {regionId: id},
            include: [{ model: Track, as: "track" }] 
        })
    } catch (error) {
        console.error("DB error: ", error);
        throw new Error("Failed to get Region Statistics: " + error.message);
    }   
}
 async function updateMarketDemand(id, data) {
    try {
        const demand = await MarketDemand.findByPk(id);
        if (!demand) {
            throw new Error("Market Demand not found");
        }   
        return await demand.update({
            demandPercentage: data.demandPercentage || demand.demandPercentage
        });
    } catch (error) {
        console.error("DB error: ", error);
        throw new Error("Failed to update Market Demand: " + error.message);
    }
}

async function deleteMarketDemand(id) {
    try {
        const demand = await MarketDemand.findByPk(id);     
        if (!demand) {
            throw new Error("Market Demand not found");
        }
        await demand.destroy();
        return true;
    } catch (error) {
        console.error("DB error: ", error);
        throw new Error("Failed to delete Market Demand: " + error.message);
    }   
}

module.exports = {
    addMarketDemand,
    getTrackStatistics,
    getRegionStatistics,
    updateMarketDemand,
    deleteMarketDemand
};