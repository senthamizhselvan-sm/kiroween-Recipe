// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC1155} from "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";

contract IngredientNFT is ERC1155, Ownable {
    using Strings for uint256;

    uint256 private _currentTokenId = 0;
    
    struct Ingredient {
        string name;
        string category;
        uint256 calories;
        uint256 protein;
        uint256 carbs;
        uint256 fat;
        uint256 rarity; // 1-5 scale
        string ipfsHash;
    }
    
    mapping(uint256 => Ingredient) public ingredients;
    mapping(address => uint256[]) public userIngredients;
    
    event IngredientMinted(
        address indexed owner,
        uint256 indexed tokenId,
        string name,
        uint256 rarity
    );
    
    constructor() ERC1155("https://ipfs.io/ipfs/{id}.json") Ownable(msg.sender) {}
    
    function mintIngredient(
        address to,
        string memory name,
        string memory category,
        uint256 calories,
        uint256 protein,
        uint256 carbs,
        uint256 fat,
        uint256 rarity,
        string memory ipfsHash,
        uint256 amount
    ) public returns (uint256) {
        _currentTokenId++;
        uint256 newTokenId = _currentTokenId;
        
        ingredients[newTokenId] = Ingredient({
            name: name,
            category: category,
            calories: calories,
            protein: protein,
            carbs: carbs,
            fat: fat,
            rarity: rarity,
            ipfsHash: ipfsHash
        });
        
        _mint(to, newTokenId, amount, "");
        userIngredients[to].push(newTokenId);
        
        emit IngredientMinted(to, newTokenId, name, rarity);
        
        return newTokenId;
    }
    
    function batchMintIngredients(
        address to,
        string[] memory names,
        string[] memory categories,
        uint256[] memory caloriesArray,
        uint256[] memory proteinArray,
        uint256[] memory carbsArray,
        uint256[] memory fatArray,
        uint256[] memory rarityArray,
        string[] memory ipfsHashes,
        uint256[] memory amounts
    ) public returns (uint256[] memory) {
        require(names.length == amounts.length, "Array length mismatch");
        
        uint256[] memory tokenIds = new uint256[](names.length);
        
        for (uint256 i = 0; i < names.length; i++) {
            tokenIds[i] = mintIngredient(
                to,
                names[i],
                categories[i],
                caloriesArray[i],
                proteinArray[i],
                carbsArray[i],
                fatArray[i],
                rarityArray[i],
                ipfsHashes[i],
                amounts[i]
            );
        }
        
        return tokenIds;
    }
    
    function getIngredient(uint256 tokenId) public view returns (Ingredient memory) {
        return ingredients[tokenId];
    }
    
    function getUserIngredients(address user) public view returns (uint256[] memory) {
        return userIngredients[user];
    }
    
    function uri(uint256 tokenId) public view override returns (string memory) {
        return string(abi.encodePacked("https://ipfs.io/ipfs/", ingredients[tokenId].ipfsHash));
    }
}
