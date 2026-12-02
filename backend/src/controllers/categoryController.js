import Category from '../models/Category.js';
export async function listCategories(req,res){ res.json(await Category.find().sort({name:1})); }
export async function createCategory(req,res){
  try{ const c=await Category.create(req.body); res.status(201).json(c); }
  catch(e){ res.status(400).json({message:e.message}); }
}
export async function updateCategory(req,res){
  try{ const c=await Category.findByIdAndUpdate(req.params.id, req.body, {new:true}); res.json(c); }
  catch(e){ res.status(400).json({message:e.message}); }
}
export async function deleteCategory(req,res){ await Category.findByIdAndDelete(req.params.id); res.json({ok:true}); }
