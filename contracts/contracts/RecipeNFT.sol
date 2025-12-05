// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract RecipeNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;
    
    struct Recipe {
        string title;
        string cuisine;
        uint256[] ingredientTokenIds;
        string instructions;
        uint256 totalCalories;
        uint256 totalProtein;
        uint256 totalCarbs;
        uint256 totalFat;
        uint256 servings;
        uint256 prepTime;
        uint256 cookTime;
        string ipfsHash;
        uint256 timestamp;
    }
    
    mapping(uint256 => Recipe) public recipes;
    mapping(address => uint256[]) public userRecipes;
    
    event RecipeMinted(
        address indexed owner,
        uint256 indexed tokenId,
        string title,
        uint256 timestamp
    );
    
    constructor() ERC721("CryptoRecipe", "RECIPE") Ownable(msg.sender) {}
    
    function mintRecipe(
        address to,
        string memory title,
        string memory cuisine,
        uint256[] memory ingredientTokenIds,
        string memory instructions,
        uint256 totalCalories,
        uint256 totalProtein,
        uint256 totalCarbs,
        uint256 totalFat,
        uint256 servings,
        uint256 prepTime,
        uint256 cookTime,
        string memory ipfsHash
    ) public returns (uint256) {
        _tokenIdCounter++;
        uint256 newTokenId = _tokenIdCounter;
        
        recipes[newTokenId] = Recipe({
            title: title,
            cuisine: cuisine,
            ingredientTokenIds: ingredientTokenIds,
            instructions: instructions,
            totalCalories: totalCalories,
            totalProtein: totalProtein,
            totalCarbs: totalCarbs,
            totalFat: totalFat,
            servings: servings,
            prepTime: prepTime,
            cookTime: cookTime,
            ipfsHash: ipfsHash,
            timestamp: block.timestamp
        });
        
        _safeMint(to, newTokenId);
        _setTokenURI(newTokenId, string(abi.encodePacked("https://ipfs.io/ipfs/", ipfsHash)));
        
        userRecipes[to].push(newTokenId);
        
        emit RecipeMinted(to, newTokenId, title, block.timestamp);
        
        return newTokenId;
    }
    
    function getRecipe(uint256 tokenId) public view returns (Recipe memory) {
        require(_ownerOf(tokenId) != address(0), "Recipe does not exist");
        return recipes[tokenId];
    }
    
    function getUserRecipes(address user) public view returns (uint256[] memory) {
        return userRecipes[user];
    }
    
    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }
    
    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
