import Ticket from '../models/Ticket.js';
export async function createTicket(req,res){
  const t = await Ticket.create({ ...req.body, user: req.user._id });
  res.status(201).json(t);
}
export async function myTickets(req,res){
  const q = req.user.role==='admin' ? {} : { user: req.user._id };
  const items = await Ticket.find(q).populate('user','name email role').sort({createdAt:-1});
  res.json(items);
}
export async function updateTicket(req,res){
  const t = await Ticket.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(t);
}
