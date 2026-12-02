import Favorite from '../models/Favorite.js';
export async function addFavorite(req,res){
  try{ const f=await Favorite.create({seeker:req.user._id, provider:req.body.providerId}); res.status(201).json(f); }
  catch(e){ res.status(400).json({message:'Already saved or invalid'}); }
}
export async function myFavorites(req,res){
  const items = await Favorite.find({seeker:req.user._id}).populate('provider','name email ratingAvg ratingCount skills address bio');
  res.json(items);
}
export async function removeFavorite(req,res){
  await Favorite.findOneAndDelete({seeker:req.user._id, provider:req.params.providerId});
  res.json({ok:true});
}
