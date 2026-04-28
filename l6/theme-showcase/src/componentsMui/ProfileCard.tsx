import { Autocomplete, Avatar, Box, Button, Dialog, DialogContent, DialogTitle, Stack, TextField, Typography } from "@mui/material"
import { Card } from "./Card"
import { useState } from "react"
import type { Skill } from "../model"

export type Profile = {
  name: string
  title: string
  location: string
  avatar: string
  bio: string;
  skills: Skill[];
}

type Props = {
  profile: Profile;
  allSkills: Skill[];
  onSave: (p: Profile) => void;
}

function ProfileCard( {profile, allSkills, onSave} : Props ) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(profile);
  
  return (
    <>
      <Card>
        <Box sx={{ gap: 2, display: "flex", alignItems: "center"}}>
          <Avatar sx={(theme) => ({ bgcolor: theme.custom.avatar, width: 56, height: 56, fontSize: "1.4rem"})}>
            {profile.avatar}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={(theme) => ({ fontWeight: 700, color: theme.custom.appTitle })}>
              {profile.name}
            </Typography>
            <Typography variant="body2" sx ={{ opacity: 0.75 }}>
              {profile.title}
            </Typography>
            <Typography variant="caption" sx ={{ opacity: 0.6 }}>
              {profile.location}
            </Typography>
          </Box>
          <Button onClick={() => {
            setForm(profile);
            setOpen(true);
          }}>
            Edit
          </Button>
        </Box>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Edit profile</DialogTitle>

        <DialogContent>
          <Stack sx ={{ spacing: 2, mt: 2 }}>
            <TextField
              label="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <TextField
              label="Bio"
              multiline
              value={form.bio}
              onChange={(e) =>
                setForm({ ...form, bio: e.target.value })
              }
            />

            <Autocomplete
              multiple
              options={allSkills}
              value={form.skills}
              onChange={(_, value) =>
                setForm({ ...form, skills: value })
              }
              getOptionLabel={(s) => s.name}
              renderInput={(params) => (
                <TextField {...params} label="Skills" />
              )}
            />

            <Button
              variant="contained"
              onClick={() => {
                onSave(form);
                setOpen(false);
              }}
            >
              Save
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ProfileCard
