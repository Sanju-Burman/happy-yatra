import React, { useState, useEffect } from 'react';
import {
  Users,
  Mail,
  Shield,
  Calendar,
  ClipboardList,
  UserX,
} from 'lucide-react';
import { adminGetUsers, adminGetUserSurvey } from '@/api.jsx';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [survey, setSurvey] = useState(null);
  const [surveyLoading, setSurveyLoading] = useState(false);
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await adminGetUsers(page);
      setUsers(data.users);
      setTotal(data.total);
    } catch {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleViewSurvey = async (user) => {
    setSelectedUser(user);
    setSurveyModalOpen(true);
    setSurveyLoading(true);
    setSurvey(null);
    try {
      const data = await adminGetUserSurvey(user._id);
      setSurvey(data);
    } catch (error) {
      if (error.response?.status === 404) {
        setSurvey(null);
      } else {
        toast.error('Error fetching survey');
      }
    } finally {
      setSurveyLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="editorial-opens flex items-center justify-between">
        <div>
          <h1 className="editorial-display text-3xl md:text-4xl text-ink">Users</h1>
          <p className="text-ink-2 mt-1">View and manage registered users.</p>
        </div>
      </div>

      <Card className="border border-rule shadow-none rounded-none bg-paper overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-paper-2 border-b border-rule-2">
              <TableRow>
                <TableHead className="editorial-label">User</TableHead>
                <TableHead className="editorial-label">Email</TableHead>
                <TableHead className="editorial-label">Role</TableHead>
                <TableHead className="editorial-label">Joined</TableHead>
                <TableHead className="text-right editorial-label">Survey</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={5} className="h-16 bg-paper-2" />
                  </TableRow>
                ))
              ) : (
                users.map((user) => (
                  <TableRow key={user._id} className="hover:bg-paper-2 transition-colors duration-150">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-paper-2 border border-rule flex items-center justify-center text-ink editorial-label font-medium">
                          {user.username[0].toUpperCase()}
                        </div>
                        <span className="font-medium text-ink">{user.username}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-ink-2">
                      <div className="flex items-center gap-1.5">
                        <Mail size={14} /> {user.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      {user.role === 'admin' ? (
                        <span className="editorial-tag text-xs inline-flex items-center gap-1 px-2.5 py-0.5 capitalize">
                          <Shield size={12} /> {user.role}
                        </span>
                      ) : (
                        <Badge variant="secondary" className="rounded-none gap-1 capitalize">
                          <Users size={12} /> {user.role}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-ink-2 text-sm num">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={13} />
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="rounded-none gap-2 text-ink hover:bg-paper-3"
                        onClick={() => handleViewSurvey(user)}
                      >
                        <ClipboardList size={16} /> View Survey
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between px-2">
        <p className="text-sm text-ink-muted num">
          Showing {users.length} of {total} users
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-none"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-none"
            disabled={page * 20 >= total}
            onClick={() => setPage(p => p + 1)}
          >
            Next
          </Button>
        </div>
      </div>

      {/* Survey Modal */}
      <Dialog open={surveyModalOpen} onOpenChange={setSurveyModalOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-none border-rule bg-paper">
          <DialogHeader>
            <DialogTitle className="editorial-display text-2xl flex items-center gap-2 text-ink">
              <ClipboardList className="text-signal" size={20} />
              Survey Results: {selectedUser?.username}
            </DialogTitle>
            <DialogDescription className="text-ink-2">
              Preferences submitted by this traveler.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {surveyLoading ? (
              <div className="space-y-4 py-8">
                <div className="h-4 w-full bg-paper-2" />
                <div className="h-4 w-3/4 bg-paper-2" />
                <div className="h-4 w-1/2 bg-paper-2" />
              </div>
            ) : survey ? (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6 border-b border-rule pb-4">
                  <div className="space-y-1">
                    <p className="editorial-label text-xs text-ink-muted">Travel Style</p>
                    <p className="font-medium text-lg capitalize text-ink">{survey.travelStyle}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="editorial-label text-xs text-ink-muted">Budget Level</p>
                    <p className="font-medium text-lg text-ink">
                      {survey.budget === 1
                        ? 'Budget'
                        : survey.budget === 2
                          ? 'Moderate'
                          : survey.budget === 3
                            ? 'Expensive'
                            : 'Luxury'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="editorial-label text-xs text-ink-muted">Interests</p>
                  <div className="flex flex-wrap gap-2">
                    {survey.interests.map((int, i) => (
                      <Badge key={i} variant="secondary" className="rounded-none">
                        {int}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="editorial-label text-xs text-ink-muted">Activities</p>
                  <div className="flex flex-wrap gap-2">
                    {survey.activities.map((act, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="rounded-none border-rule-2 text-ink"
                      >
                        {act}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-rule text-xs text-ink-muted num">
                  Submitted on {new Date(survey.createdAt).toLocaleString()}
                </div>
              </div>
            ) : (
              <div className="py-10 text-center space-y-3">
                <div className="mx-auto h-12 w-12 bg-paper-2 border border-rule flex items-center justify-center text-ink-muted">
                  <UserX size={20} />
                </div>
                <p className="text-ink-2">No survey results found for this user.</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
