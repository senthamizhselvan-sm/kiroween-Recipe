// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract PantryRegistry is Ownable {
    struct PantryItem {
        uint256 ingredientTokenId;
        uint256 quantity;
        uint256 addedTimestamp;
        bool isActive;
    }
    
    mapping(address => mapping(uint256 => PantryItem)) public userPantry;
    mapping(address => uint256[]) public userPantryTokenIds;
    
    event ItemAddedToPantry(address indexed user, uint256 indexed tokenId, uint256 quantity);
    event ItemRemovedFromPantry(address indexed user, uint256 indexed tokenId);
    event ItemUsedInRecipe(address indexed user, uint256 indexed tokenId, uint256 quantity);
    
    constructor() Ownable(msg.sender) {}
    
    function addToPantry(uint256 tokenId, uint256 quantity) public {
        if (!userPantry[msg.sender][tokenId].isActive) {
            userPantryTokenIds[msg.sender].push(tokenId);
        }
        
        userPantry[msg.sender][tokenId] = PantryItem({
            ingredientTokenId: tokenId,
            quantity: userPantry[msg.sender][tokenId].quantity + quantity,
            addedTimestamp: block.timestamp,
            isActive: true
        });
        
        emit ItemAddedToPantry(msg.sender, tokenId, quantity);
    }
    
    function removeFromPantry(uint256 tokenId) public {
        require(userPantry[msg.sender][tokenId].isActive, "Item not in pantry");
        
        userPantry[msg.sender][tokenId].isActive = false;
        userPantry[msg.sender][tokenId].quantity = 0;
        
        emit ItemRemovedFromPantry(msg.sender, tokenId);
    }
    
    function useIngredient(uint256 tokenId, uint256 quantity) public {
        require(userPantry[msg.sender][tokenId].isActive, "Item not in pantry");
        require(userPantry[msg.sender][tokenId].quantity >= quantity, "Insufficient quantity");
        
        userPantry[msg.sender][tokenId].quantity -= quantity;
        
        if (userPantry[msg.sender][tokenId].quantity == 0) {
            userPantry[msg.sender][tokenId].isActive = false;
        }
        
        emit ItemUsedInRecipe(msg.sender, tokenId, quantity);
    }
    
    function getPantryItem(address user, uint256 tokenId) public view returns (PantryItem memory) {
        return userPantry[user][tokenId];
    }
    
    function getUserPantryTokenIds(address user) public view returns (uint256[] memory) {
        return userPantryTokenIds[user];
    }
    
    function getActivePantryItems(address user) public view returns (PantryItem[] memory) {
        uint256[] memory tokenIds = userPantryTokenIds[user];
        uint256 activeCount = 0;
        
        for (uint256 i = 0; i < tokenIds.length; i++) {
            if (userPantry[user][tokenIds[i]].isActive) {
                activeCount++;
            }
        }
        
        PantryItem[] memory activeItems = new PantryItem[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 0; i < tokenIds.length; i++) {
            if (userPantry[user][tokenIds[i]].isActive) {
                activeItems[index] = userPantry[user][tokenIds[i]];
                index++;
            }
        }
        
        return activeItems;
    }
}
