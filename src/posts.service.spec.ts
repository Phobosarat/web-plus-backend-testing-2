
import { PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;

  beforeEach(() => {
    postsService = new PostsService();
  });

  describe('.findMany', () => {
    const posts = [
      { text: 'Post 1' },
      { text: 'Post 2' },
      { text: 'Post 3' },
      { text: 'Post 4' },
    ];

    const expectedPosts = [
      { id: '1', text: 'Post 1' },
      { id: '2', text: 'Post 2' },
      { id: '3', text: 'Post 3' },
      { id: '4', text: 'Post 4' },
    ];

    beforeEach(() => {
      posts.forEach((post) => postsService.create(post));
    });

    it('should return all posts if called without options', () => {
      expect(postsService.findMany()).toEqual(expectedPosts);
    });

    it('should return correct posts for skip and limit options', () => {
      expect(
        postsService.findMany({ skip: 1, limit: 2 }),
      ).toEqual([expectedPosts[1], expectedPosts[2]]);
    });

    it('should return all posts for empty options', () => {
      expect(postsService.findMany({})).toEqual(expectedPosts);
    });

    it('should return correct posts for skip option only', () => {
      expect(postsService.findMany({ skip: 2 })).toEqual([
        expectedPosts[2],
        expectedPosts[3],
      ]);
    });

    it('should return correct posts for limit option only', () => {
      expect(postsService.findMany({ limit: 2 })).toEqual([
        expectedPosts[0],
        expectedPosts[1],
      ]);
    });

    it('should return all posts when skip is zero', () => {
      expect(postsService.findMany({ skip: 0 })).toEqual(
        expectedPosts,
      );
    });

    it('should return an empty array when limit is zero', () => {
      expect(postsService.findMany({ limit: 0 })).toEqual([]);
    });

    it('should return an empty array when skip exceeds posts count', () => {
      expect(postsService.findMany({ skip: 10 })).toEqual([]);
    });

    it('should return all posts when limit exceeds posts count', () => {
      expect(postsService.findMany({ limit: 10 })).toEqual(
        expectedPosts,
      );
    });

    it('should return remaining posts when limit exceeds remaining count', () => {
      expect(
        postsService.findMany({ skip: 3, limit: 10 }),
      ).toEqual([expectedPosts[3]]);
    });

    it('should return an empty array when skip equals posts count', () => {
      expect(postsService.findMany({ skip: 4 })).toEqual([]);
    });

    it('should not modify stored posts', () => {
      postsService.findMany({ skip: 1, limit: 2 });

      expect(postsService.findMany()).toEqual(expectedPosts);
    });

    it('should return an empty array when there are no posts', () => {
      const emptyService = new PostsService();

      expect(emptyService.findMany()).toEqual([]);
      expect(
        emptyService.findMany({ skip: 1, limit: 2 }),
      ).toEqual([]);
    });
  });
});
