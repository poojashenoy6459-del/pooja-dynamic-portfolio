const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data: resets when the server restarts.
let profile = {name:'Pooja R Shenoy', title:'Information Science Engineering Student', location:'Bengaluru, India', bio:'First-year engineering student interested in programming, robotics, embedded systems and practical problem-solving.', email:'', github:'https://github.com/poojashenoy6459-del', linkedin:'https://linkedin.com/in/pooja-shenoy-49500b444'};
let skills = [
 {id:1,name:'C',category:'Programming'}, {id:2,name:'HTML',category:'Web'}, {id:3,name:'Python (Basics)',category:'Programming'}, {id:4,name:'Arduino (Basics)',category:'Hardware'}, {id:5,name:'Microsoft Office',category:'Tools'}
];
let projects = [
 {id:1,title:'Obstacle-Avoiding Arduino Car',description:'A basic robotic car that detects obstacles using sensors and changes direction to avoid collisions.',tech:['Arduino','Sensors','Robotics'],status:'Completed'},
 {id:2,title:'Smart Medicine Reminder',description:'An Arduino-based reminder concept to help users follow medicine schedules using timed alerts.',tech:['Arduino','RTC','Embedded Systems'],status:'In Progress'},
 {id:3,title:'Two-Wheel Line Following Car',description:'A two-wheel robot prototype using IR sensors and an L298N motor driver to follow a line.',tech:['Arduino','IR Sensors','L298N'],status:'In Progress'}
];
let achievements = [{id:1,title:'PUC Academic Achievement',description:'96.33% in Pre-University Education'},{id:2,title:'Karate',description:'Purple belt'}];
let nextId = {skills:6, projects:4, achievements:3};
const cleanText = v => typeof v === 'string' ? v.trim() : '';
app.get('/api/profile', (req,res)=>res.json(profile));
app.put('/api/profile', (req,res)=>{
 const fields=['name','title','location','bio','email','github','linkedin'];
 for(const f of fields) if(req.body[f] !== undefined) profile[f]=cleanText(req.body[f]);
 if(!profile.name) return res.status(400).json({error:'Name is required'});
 res.json(profile);
});
app.get('/api/skills',(req,res)=>res.json(skills));
app.post('/api/skills',(req,res)=>{const name=cleanText(req.body.name), category=cleanText(req.body.category)||'Other'; if(!name)return res.status(400).json({error:'Skill name is required'}); const item={id:nextId.skills++,name,category};skills.push(item);res.status(201).json(item);});
app.put('/api/skills/:id',(req,res)=>{const item=skills.find(x=>x.id===Number(req.params.id));if(!item)return res.status(404).json({error:'Skill not found'});if(req.body.name!==undefined)item.name=cleanText(req.body.name);if(req.body.category!==undefined)item.category=cleanText(req.body.category);if(!item.name)return res.status(400).json({error:'Skill name is required'});res.json(item);});
app.delete('/api/skills/:id',(req,res)=>{const n=skills.length;skills=skills.filter(x=>x.id!==Number(req.params.id));if(skills.length===n)return res.status(404).json({error:'Skill not found'});res.status(204).end();});
app.get('/api/projects',(req,res)=>res.json(projects));
app.post('/api/projects',(req,res)=>{const title=cleanText(req.body.title),description=cleanText(req.body.description);if(!title||!description)return res.status(400).json({error:'Project title and description are required'});const tech=Array.isArray(req.body.tech)?req.body.tech.map(cleanText).filter(Boolean):cleanText(req.body.tech).split(',').map(x=>x.trim()).filter(Boolean);const item={id:nextId.projects++,title,description,tech,status:cleanText(req.body.status)||'In Progress'};projects.push(item);res.status(201).json(item);});
app.put('/api/projects/:id',(req,res)=>{const item=projects.find(x=>x.id===Number(req.params.id));if(!item)return res.status(404).json({error:'Project not found'});if(req.body.title!==undefined)item.title=cleanText(req.body.title);if(req.body.description!==undefined)item.description=cleanText(req.body.description);if(req.body.tech!==undefined)item.tech=Array.isArray(req.body.tech)?req.body.tech.map(cleanText).filter(Boolean):cleanText(req.body.tech).split(',').map(x=>x.trim()).filter(Boolean);if(req.body.status!==undefined)item.status=cleanText(req.body.status);if(!item.title||!item.description)return res.status(400).json({error:'Project title and description are required'});res.json(item);});
app.delete('/api/projects/:id',(req,res)=>{const n=projects.length;projects=projects.filter(x=>x.id!==Number(req.params.id));if(projects.length===n)return res.status(404).json({error:'Project not found'});res.status(204).end();});
app.get('/api/achievements',(req,res)=>res.json(achievements));
app.post('/api/achievements',(req,res)=>{const title=cleanText(req.body.title),description=cleanText(req.body.description);if(!title||!description)return res.status(400).json({error:'Title and description are required'});const item={id:nextId.achievements++,title,description};achievements.push(item);res.status(201).json(item);});
app.delete('/api/achievements/:id',(req,res)=>{const n=achievements.length;achievements=achievements.filter(x=>x.id!==Number(req.params.id));if(achievements.length===n)return res.status(404).json({error:'Achievement not found'});res.status(204).end();});
app.use('/api',(req,res)=>res.status(404).json({error:'API endpoint not found'}));
app.listen(PORT,()=>console.log(`Portfolio running at http://localhost:${PORT}`));
