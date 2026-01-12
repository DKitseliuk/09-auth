// app/(private routes)/profile/edit/page.tsx

'use client';

import css from './EditProfilePage.module.css';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { useMutation } from '@tanstack/react-query';
import { getMe, updateMe } from '@/lib/api/clientApi';
import toast, { Toaster } from 'react-hot-toast';

const EditProfile = () => {
  const router = useRouter();
  const user = useAuthStore(state => state.user);
  const setUser = useAuthStore(state => state.setUser);
  const [username, setUsername] = useState<string | undefined>(user?.username);

  const editProfileMutation = useMutation({
    mutationFn: updateMe,
    onSuccess: async () => {
      const updatedUser = await getMe();
      setUser(updatedUser);
      router.push('/profile');
    },
    onError: () => {
      toast.error('Failed to edit username. Please try again.');
    },
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value);
  };

  const handleCancelBtn = () => {
    router.back();
  };

  const handleSubmit = (formData: FormData) => {
    const newUsername = formData.get('username') as string;
    if (newUsername.length < 3 || newUsername.length > 50) {
      toast.error('Username must be between 3 and 50 characters!');
      return;
    }

    editProfileMutation.mutate(newUsername);
  };

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>
        {user ? (
          <>
            <Image
              src={user.avatar}
              alt="User Avatar"
              width={120}
              height={120}
              className={css.avatar}
            />

            <form className={css.profileInfo} action={handleSubmit}>
              <div className={css.usernameWrapper}>
                <label htmlFor="username">Username:</label>
                <input
                  id="username"
                  type="text"
                  name="username"
                  className={css.input}
                  defaultValue={username}
                  onChange={handleInputChange}
                  disabled={editProfileMutation.isPending}
                />
              </div>

              <p>Email: {user.email}</p>

              <div className={css.actions}>
                <button
                  type="submit"
                  className={css.saveButton}
                  disabled={editProfileMutation.isPending}
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={handleCancelBtn}
                  className={css.cancelButton}
                  disabled={editProfileMutation.isPending}
                >
                  Cancel
                </button>
              </div>
            </form>
          </>
        ) : (
          <div>User not found. Please sing in.</div>
        )}
      </div>
      <Toaster />
    </main>
  );
};

export default EditProfile;
