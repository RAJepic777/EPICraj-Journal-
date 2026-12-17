import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const [submitError, setSubmitError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {
        setSubmitError("");
        setIsSubmitting(true);
        try {
            if (!userData?.$id) {
                throw new Error("Please log in before submitting a post.");
            }

            if (post) {
                const image = data.image?.[0];
                const file = image ? await appwriteService.uploadFile(image) : null;
                if (image && !file?.$id) {
                    throw new Error("The featured image could not be uploaded.");
                }

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? appwriteService.getFileUrl(file.$id) : undefined,
                });
                if (!dbPost?.$id) {
                    throw new Error("The post could not be updated.");
                }

                if (file && post.featuredImage) {
                    await appwriteService.deleteFile(post.featuredImage);
                }
                navigate(`/post/${dbPost.$id}`);
                return;
            }

            const image = data.image?.[0];
            if (!image) {
                throw new Error("Please select a featured image.");
            }

            const file = await appwriteService.uploadFile(image);
            if (!file?.$id) {
                throw new Error("The featured image could not be uploaded.");
            }

            const dbPost = await appwriteService.createPost({
                ...data,
                featuredImage: appwriteService.getFileUrl(file.$id),
                userId: userData.$id,
            });
            if (!dbPost?.$id) {
                throw new Error("The post could not be created.");
            }
            navigate(`/post/${dbPost.$id}`);
        } catch (error) {
            console.error("Post form :: submit :: error", error);
            setSubmitError(error instanceof Error ? error.message : "The post could not be saved.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="post-form flex flex-wrap">
            {submitError && (
                <p role="alert" className="form-alert mb-4 w-full rounded border border-red-400 bg-red-50 p-3 text-red-700">
                    {submitError}
                </p>
            )}
            <div className="post-form-main w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="post-form-side w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFileUrl(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button
                    type="submit"
                    bgColor={post ? "bg-green-500" : undefined}
                    className="w-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Saving..." : post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
}
